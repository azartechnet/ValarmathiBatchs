const http=require('http')
const server=http.createServer((req,res)=>{
    res.writeHead(200,{
        'Content-Type':'text/plain'
    })
    switch(req.url)
    {
        case '/':
            res.end("welcome to Home Page")
            break;
        case '/about':
            res.end("This is About Page")
            break;
        case '/contact':
            res.end("Contact Page")
            break;
        case '/services':
            res.end("Services")
            break;
        default:
            res.writeHead(404)
            res.end("Page Not Found")
    }
})
server.listen(3000)