
package in.sj;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class RedisLearningLabApplication {

    public static void main(String[] args) {
        SpringApplication.run(
                RedisLearningLabApplication.class, args);
    }
}
