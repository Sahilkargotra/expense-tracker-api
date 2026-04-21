import ratelimiter from "../config/upstash.js";

const rateLimiterMiddleware = async (req, res, next) => {
    try {   
        // Here we can use a unique identifier for the user, such as their IP address or user ID, to create a more specific rate limit key. For simplicity, we'll use a static key in this example.
        const {success} = await ratelimiter.limit("my-rate-limit");
        if(!success){
            return res.status(429).json({message : "Too many requests"});
        }
        next();
    }
    catch (error) {
        console.error("Error in rate limiter middleware:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

export default rateLimiterMiddleware;