
package in.sj.service;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.UUID;

import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.stereotype.Service;

import in.sj.dto.BulkProductResponse;
import in.sj.dto.ProductRequest;
import in.sj.metrics.CacheMetrics;
import in.sj.model.Product;
import in.sj.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository repository;
    private final CacheManager cacheManager;
    private final CacheMetrics cacheMetrics;

    public ProductService(
            ProductRepository repository,
            CacheManager cacheManager,
            CacheMetrics cacheMetrics) {

        this.repository = repository;
        this.cacheManager = cacheManager;
        this.cacheMetrics = cacheMetrics;
    }

    // CREATE SINGLE PRODUCT
    public Product createProduct(ProductRequest request) {

        Product product = new Product(
                UUID.randomUUID().toString(),
                request.name(),
                request.price(),
                request.category()
        );

        return repository.save(product);
    }

    // CREATE MULTIPLE PRODUCTS
    public BulkProductResponse createProducts(
            List<ProductRequest> requests) {

        List<Product> existingProducts =
                new ArrayList<>(repository.findAll());

        List<Product> createdProducts = new ArrayList<>();

        int skippedCount = 0;

        for (ProductRequest request : requests) {

            boolean alreadyExists = existingProducts.stream()
                    .anyMatch(product ->
                            product.getName().equalsIgnoreCase(request.name())
                            && product.getCategory().equalsIgnoreCase(request.category())
                    );

            if (alreadyExists) {
                skippedCount++;
                continue;
            }

            Product product = createProduct(request);

            createdProducts.add(product);
            existingProducts.add(product);
        }

        return new BulkProductResponse(
                createdProducts.size(),
                skippedCount,
                createdProducts
        );
    }

    // READ PRODUCT BY ID - REDIS CACHE WITH METRICS
    public Product getProductById(String id) {

        Cache cache = cacheManager.getCache("products");

        if (cache == null) {
            throw new IllegalStateException(
                    "Products cache is not configured");
        }

        // Check Redis cache
        Product cachedProduct = cache.get(id, Product.class);

        if (cachedProduct != null) {

            cacheMetrics.recordHit();

            System.out.println(
                    "CACHE HIT - Product found in Redis");

            return cachedProduct;
        }

        // Cache MISS
        cacheMetrics.recordMiss();

        System.out.println(
                "CACHE MISS - Fetching product from repository");

        Product product = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Product not found: " + id));

        // Store product in Redis
        cache.put(id, product);

        return product;
    }

    // READ ALL PRODUCTS
    public Collection<Product> getAllProducts() {

        return repository.findAll();
    }

    // CACHE EVICTION HELPER METHOD
    private void evictProductCache(String id) {

        Cache cache = cacheManager.getCache("products");

        if (cache != null && cache.evictIfPresent(id)) {

            cacheMetrics.recordEviction();

            System.out.println(
                    "CACHE EVICTED - Product ID: " + id);
        }
    }

    // UPDATE PRODUCT
    public Product updateProduct(
            String id,
            ProductRequest request) {

        Product product = new Product(
                id,
                request.name(),
                request.price(),
                request.category()
        );

        Product updatedProduct = repository.save(product);

        // Remove old cached product
        evictProductCache(id);

        return updatedProduct;
    }

    // DELETE PRODUCT
    public void deleteProduct(String id) {

        repository.deleteById(id);

        // Remove cached product
        evictProductCache(id);
    }
}
