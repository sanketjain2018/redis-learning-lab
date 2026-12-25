
package in.sj.dto;

public record CacheStatsResponse(
        long totalRequests,
        long cacheHits,
        long cacheMisses,
        long cacheEvictions,
        double hitRatio
) {}
