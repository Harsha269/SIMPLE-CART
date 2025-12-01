

const logger = (request , response , next)=>{
    const path = request.url
    const method = request.method
    const startTime = new Date().getTime();

    response.on("finish" ,()=>{
        const endTime = new Date().getTime()
        const duration = endTime - startTime
        const statusCode = response.statusCode
        console.log(`${method} ${path} ${statusCode} - ${duration}--ms`);
        
    })
    next();
}
module.exports = {logger};