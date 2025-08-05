const express = require('express')
const cors = require('cors')
const app = express();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 5000;


//rakibrh1232
//

app.use(cors())
app.use(express.json())



const uri = "mongodb+srv://rakibrh1232:YKk0HVkEDstk1pvl@cluster0.vlbcfwa.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();

        const database = client.db("user");
        const userco = database.collection("usercollection");

        app.get('/getdata', async (req, res) => {
            const finddata = userco.find()
            const result = await finddata.toArray()
            res.send(result)
        })

        app.post('/datauser', async (req, res) => {
            const data = req.body
            console.log('new user', data)
            const result = await userco.insertOne(data);
            res.send(result)
        })

        app.delete('/datauser/:id', async (req, res) => {
            const iddata = req.params.id
            console.log('this is deletet', iddata)
            const quary = { _id: new ObjectId(iddata) }
            const result = await userco.deleteOne(quary)
            res.send(result)
        })


        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);




app.get('/', (req, res) => {
    res.send('simple crud requst')
})
app.listen(port, () => {
    console.log(`simpol port running:${port}`)
})