export const validateCreateAssignmentData = (req, res, next) => {
  if (!req.body.title) {
    return res.status(400).json({ message: "กรุณาใส่ Title" });
  }

  if (!req.body.content) {
    return res.status(400).json({ message: "กรุณาใส่ Content" });
  }

  if (!req.body.category) {
    return res.status(400).json({ message: "กรุณาใส่ Category" });
  }

  if (!req.body.email) {
    return res.status(400).json({ message: "กรุณาใส่ Email" });
  }

  const email = req.body.email;
  const emailValidation = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  if (!emailValidation(email)) {
    return res.status(400).json({ message: "กรุณาใส่ email ให้ถูกรูปแบบ" });
  }

  const subject = ["Math", "English", "Biology"];
  const categoryCheck = subject.includes(req.body.category);

  if (!categoryCheck) {
    return res.status(400).json({ message: "กรุณาระบุ Category ให้ถูกต้อง" });
  }

  if (req.body.content.length < 500 || req.body.content.length > 1000) {
    return res
      .status(400)
      .json({ message: "Content ต้องมีความยาวระหว่าง 500 - 1000 ตัวอักษร" });
  }

  next();
};
