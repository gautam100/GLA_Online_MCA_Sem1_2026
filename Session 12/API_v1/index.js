const express = require("express");
const connection = require("./connection.js");
const bodyParser = require("body-parser");

let app = express();
app.use(bodyParser.json()); //Middleware: convert incoming data into json

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// Fetch data
app.get("/api/employees", (req, resp) => {
  connection.query("select * from employees", (err, result) => {
    if (err) {
      resp.status(404).json({ err: err });
    } else {
      resp.status(200).json({ data: result });
    }
  });
});

// Fetch single record
app.get("/api/employees/:id", (req, resp) => {
  let id = req.params.id;
  connection.query(
    `select * from employees where emp_id = ${id}`,
    (err, result) => {
      if (err) {
        resp.status(404).json({ err: err });
      } else {
        resp.status(200).json({ data: result });
      }
    },
  );
});

// Record insert
app.post("/api/employee", (req, res) => {
  let body = req.body;
  connection.query(
    `INSERT INTO employees(emp_name,emp_age, emp_salary,emp_department) VALUES ('${body.name}','${body.age}','${body.salary}','${body.department}')`,
    (err, result) => {
      if (err) {
        return res.status(404).json({ msg: `Error in SQL: ${err}` });
      } else {
        return res
          .status(200)
          .json({ msg: "One record inserted successfully!" });
      }
    },
  );
});

// Delete record
app.delete("/api/employee/:id", (req, resp) => {
  const id = req.params.id;
  connection.query(
    `delete from employees where emp_id= ${id}`,
    (err, result) => {
      if (err) {
        resp.status(404).json({ msg: `Error in SQL: ${err}` });
      } else {
        resp
          .status(200)
          .json({ msg: `Record having id ${id} is deleted successfully!! ` });
      }
    },
  );
});

// Update record -- (i) patch

app.patch("/api/employee", (req, resp) => {
  const body = req.body;

  connection.query(
    `update employees set emp_name = '${body.emp_name}', emp_age = '${body.emp_age}', emp_salary = '${body.emp_salary}' where emp_id= ${body.emp_id}`,
    (err, result) => {
      if (err) {
        return resp.status(404).json({ msg: `Error in SQL: ${err}` });
      } else {
        return resp.status(200).json({ msg: `Record updated successfully! ` });
      }
    },
  );
});

// update record -- put
app.put("/api/employee", (req, resp) => {
  const body = req.body;
  connection.query(
    `update employees set emp_name = '${body.emp_name}', emp_age = '${body.emp_age}', emp_salary = '${body.emp_salary}' where emp_id= ${body.emp_id}`,
    (err, result) => {
      if (err) {
        resp.status(404).json({ msg: `Error in SQL: ${err}` });
      } else {
        resp.status(200).json({ msg: `Record updated successfully! ` });
      }
    },
  );
});


// app.put("/api/employee/:id", (req, res) => {
//   let id = req.params.id;
//   let body = req.body;
//   connection.query(
//     `UPDATE employees SET emp_name = '${body.name}',
//      emp_age = '${body.age}', emp_salary = '${body.salary}',
//      emp_department = '${body.department}' WHERE emp_id = ${id}`,
//     (err, result) => {
//       if (err) {
//         return res.status(404).json({ msg: `Error in SQL: ${err}` });
//       } else {
//         return res
//           .status(200)
//           .json({ msg: "One record updated successfully!" });
//       }
//     },
//   );
// });



// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
app.listen(3000, () => {
  console.log("Application is running in port 3000");
});
