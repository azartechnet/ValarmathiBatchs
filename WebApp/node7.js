const http=require('http')
const server=http.createServer((req,res)=>{
    res.writeHead(200,{
        'Content-Type':'text/html'
    })
    res.write("<h1>StudentDetails")
    res.write("<p>Name:Azar</p>")
    res.write("<p>Age:25</p>")
    res.end()
});
server.listen(3000,()=>{
    console.log("Server is Running..")
})