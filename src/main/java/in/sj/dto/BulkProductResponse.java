package in.sj.dto;

import in.sj.model.Product;
import java.util.List;

public record BulkProductResponse(
        int createdCount,
        int skippedCount,
        List<Product> products
) {}