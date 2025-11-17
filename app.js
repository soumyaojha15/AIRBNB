//CORE MODULE
const path = require('path');

//EXTERNAL MODULE 
const express = require('express');
const session = require('express-session');
const MongoDbStore = require('connect-mongodb-session')(session);
const multer = require('multer');
const DB_PATH = "mongodb+srv://root:root@completecoading.qtxlchh.mongodb.net/airbnb?retryWrites=true&w=majority&appName=CompleteCoading";

//LOCAL MODULE
const storeRouter = require('./routes/storeRouter.js');
const  hostRouter  = require('./routes/hostRouter.js');
const rootDir = require('./utils/pathUtil.js');
const authRouter = require('./routes/authRouter.js');
const errorController = require("./controller/errors.js");
const { default: mongoose, Collection } = require('mongoose');



const app = express();


app.set('view engine', 'ejs');
app.set('views', 'views');

const store = new MongoDbStore({
    uri: DB_PATH,
    Collection: "session"
});

// app.use((req, res, next) => {
//     console.log(req.url, req.method);
//     next();
// });
const randomSring = (length) => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, randomSring(10) + '-' + file.originalname);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png' || file.mimetype === 'image/jpg') {
        cb(null, true);
    } else {
        cb(null, false);
    }
};

const multerOptions = {
    storage, fileFilter
}

app.use(express.urlencoded());
app.use(multer(multerOptions).single('photo'));
app.use(express.static(path.join(rootDir, 'public')));
// Serve Font Awesome from node_modules
app.use('/fa', express.static(rootDir + '/node_modules/@fortawesome/fontawesome-free'));
app.use("/uploads", express.static(path.join(rootDir, 'uploads')));
app.use("/host/uploads", express.static(path.join(rootDir, 'uploads')));
app.use("/homes/uploads", express.static(path.join(rootDir, 'uploads')));

app.use(session({
    secret: "Knowledgegate ai with complete coading",
    resave: false,
    saveUninitialized: true,
    store 
}));

app.use((req, res, next) => { 
    req.isLoogedIn = req.session.isLoogedIn
    next();
})
    

app.use(authRouter);
app.use(storeRouter);

app.use("/host", (req, res, next) => {
    if (req.isLoogedIn) {
        next();
    } else {
    return res.redirect('/login');

    }
    });


app.use("/host", hostRouter);



app.use(errorController.error1);



const PORT = 3001;

mongoose.connect(DB_PATH).then(() => {
      app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});

})