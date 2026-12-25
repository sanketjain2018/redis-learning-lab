
package in.sj.metrics;

import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Component;

import in.sj.dto.CacheStatsResponse;

@Component
public class CacheMetrics {

    private final AtomicLong cacheHits = new AtomicLong(0);
    private final AtomicLong cacheMisses = new AtomicLong(0);
    private final AtomicLong cacheEvictions = new AtomicLong(0);

    public void recordHit() {
        cacheHits.incrementAndGet();
    }

    public void recordMiss() {
        cacheMisses.incrementAndGet();
    }

    public void recordEviction() {
        cacheEvictions.incrementAndGet();
    }

    public CacheStatsResponse getStats() {

        long hits = cacheHits.get();
        long misses = cacheMisses.get();

        long total = hits + misses;

        double ratio = total == 0
                ? 0.0
                : (double) hits / total * 100;

        return new CacheStatsResponse(
                total,
                hits,
                misses,
                cacheEvictions.get(),
                ratio
        );
    }
}
