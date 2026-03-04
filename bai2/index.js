const express = require('express');
const app = express();
const cors = require('cors');
const morgan = require('morgan');
const port = 3000;


app.use(cors());
app.use(morgan('dev'));
app.use(express.json());


app.post('/check-point', (req, res) => {
    const point = parseInt(req.body.point);
    let result = "";

    if (isNaN(point) || point < 0) {
        result = "Vui lòng nhập điểm hợp lệ";
    }
    else if (point < 65) {
        result = "Trung bình";
    }
    else if (point >= 65 && point <= 79) {
        result = "Khá";
    }
    else if (point >= 80 && point <= 89) {
        result = "Giỏi"
    } else {
        result = "Xuất sắc"
    }

    res.json({ message: result });
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
