const express = require('express');
const app = express();
const cors = require('cors');
const morgan = require('morgan');
const port = 3000;


app.use(cors());
app.use(morgan('dev'));
app.use(express.json());


app.post('/check-age', (req, res) => {
    const age = parseInt(req.body.age);
    let result = "";

    if (isNaN(age) || age < 0) {
        result = "Vui lòng nhập tuổi hợp lệ";
    }
    else if (age < 18) {
        result = "Nhóm tuổi: Trẻ em (Dưới 18)";
    }
    else if (age < 60) {
        result = "Nhóm tuổi: Người lớn (18-60)";
    }
    else {
        result = "Nhóm tuổi: Người già (Trên 60)";
    }

    res.json({ message: result });
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
