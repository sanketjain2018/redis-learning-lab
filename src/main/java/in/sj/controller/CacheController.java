
package in.sj.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import in.sj.dto.CacheStatsResponse;
import in.sj.metrics.CacheMetrics;

@RestController
@RequestMapping("/api/cache")
@CrossOrigin(origins = "http://localhost:5173")
public class CacheController {

    private final CacheMetrics cacheMetrics;

    public CacheController(CacheMetrics cacheMetrics) {
        this.cacheMetrics = cacheMetrics;
    }

    @GetMapping("/stats")
    public CacheStatsResponse getCacheStats() {
        return cacheMetrics.getStats();
    }
}
