
package in.sj.controller;

import java.util.Collection;
import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import in.sj.dto.BulkProductResponse;
import in.sj.dto.ProductRequest;
import in.sj.model.Product;
import in.sj.service.ProductService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    // CREATE SINGLE PRODUCT
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Product create(
            @Valid @RequestBody ProductRequest request) {

        return service.createProduct(request);
    }

    // CREATE MULTIPLE PRODUCTS
    @PostMapping("/bulk")
    public ResponseEntity<BulkProductResponse> createBulk(
            @Valid @RequestBody List<@Valid ProductRequest> requests) {

        if (requests == null || requests.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        BulkProductResponse response =
                service.createProducts(requests);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    // GET PRODUCT BY ID
    @GetMapping("/{id}")
    public Product getById(@PathVariable String id) {
        return service.getProductById(id);
    }

    // GET ALL PRODUCTS
    @GetMapping
    public Collection<Product> getAll() {
        return service.getAllProducts();
    }

    // UPDATE PRODUCT
    @PutMapping("/{id}")
    public Product update(
            @PathVariable String id,
            @Valid @RequestBody ProductRequest request) {

        return service.updateProduct(id, request);
    }

    // DELETE PRODUCT
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        service.deleteProduct(id);
    }
}
