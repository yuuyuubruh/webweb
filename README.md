<<<<<<< HEAD
\# BMI Calculator



A simple web application built with \*\*Node.js\*\* and \*\*Express\*\* to calculate Body Mass Index (BMI) and classify the result into standard categories.



\## Features



\- Form to enter weight (in kg) and height (in meters)

\- Server-side input validation and BMI calculation

\- Classification into BMI categories with clear feedback and error handling

\- HTML escaping to prevent XSS injection

\- Static CSS styling



\## Project Structure



bmi-assignment/

├── public/

│   └── style.css

├── utils/

│   └── bmi.js

├── views/

│   └── page.js

├── index.js

├── package.json

└── README.md



\## Installation and Running



1\. Install dependencies:

&#x20;  npm install

2\. Start the server:

&#x20;  node index.js

3\. Open http://localhost:3000 in your browser.



\## Routes



\- GET / — renders the BMI calculator form

\- POST /calculate-bmi — validates input, calculates BMI, and renders the result or error message



\## BMI Categories



\- Underweight: BMI < 18.5

\- Normal weight: 18.5 <= BMI < 25

\- Overweight: 25 <= BMI < 30

\- Obese: BMI >= 30

=======
# web2
>>>>>>> 3aad5b1e4d21d323718532a8db729468ca42ee70
