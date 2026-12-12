Yerassyl Gabbas
SE-2513

1. Create a new Node.js project:
○	Initialize the project using npm init -y and install express (npm install express).
<img width="722" height="621" alt="image" src="https://github.com/user-attachments/assets/d0cf8aae-170a-4a5c-8c3d-9fea78c04bfb" />
<img width="625" height="177" alt="image" src="https://github.com/user-attachments/assets/8bb53309-fbe5-4bbd-bc57-ec757051ca00" />

2.	Create an Express Server: Set up a basic Express server that listens on port 3000.
   <img width="685" height="145" alt="image" src="https://github.com/user-attachments/assets/7cd772c0-d49b-4c59-80d2-4e70b7a98316" />
   
3.	Middleware & Request Parsing: Enable built-in body parsing middleware (app.use(express.urlencoded({ extended: true }))) so POST form submissions are accessible via req.body.
<img width="558" height="21" alt="image" src="https://github.com/user-attachments/assets/c69764f2-41c8-40a4-a9d9-6d0f0210c96d" />

4.	Create the BMI Calculator Endpoint: The BMI calculation endpoint should handle GET or POST requests where a user can send their height and weight.
○	GET /: This route should render a simple HTML form where the user
can input their weight and height.
○	POST /calculate-bmi: This route should accept the user's input (weight and height) and calculate the BMI. 
Server-side validation: Check that both values are present, finite numbers, and strictly greater than 0.
<img width="697" height="213" alt="image" src="https://github.com/user-attachments/assets/634b18dd-4b96-42a6-8d3b-91ffbdf3fca6" />
<img width="517" height="390" alt="image" src="https://github.com/user-attachments/assets/9385bf11-0fc6-4dd1-90f5-de7d8a2e876e" />
<img width="477" height="221" alt="image" src="https://github.com/user-attachments/assets/965a7689-a0d3-4325-be86-57d62c3bed18" />


5.	Return the BMI Result: After calculating the BMI, return the result with a simple message indicating if the BMI is underweight, normal, overweight, or obese.
○	Use the formula: BMI = weight (kg) / height2 (m)
○	Based on the BMI value, determine the category:
i.	Underweight: BMI < 18.5
ii.	Normal weight: 18.5 <= BMI < 24.9
iii.	Overweight: 25 <= BMI < 29.9
iv.	Obese: BMI >= 30
○	After calculation, return a response to the user indicating their BMI value and the category.
○	Display the result on the web page

<img width="525" height="340" alt="image" src="https://github.com/user-attachments/assets/d1578d09-4ae9-425e-97aa-699a17999938" />

6.	Enhance User Interface: Create a clean and responsive HTML form.
○	Check if weight and height are positive numbers. Show an alert or message if inputs are invalid.
○	Add CSS for styling:
i.	Input fields, buttons, and layout.
ii.	Color-coded BMI result display for different categories.
iii.	Example: Green for "Normal," yellow for "Overweight," and red for "Obese."
<img width="472" height="276" alt="image" src="https://github.com/user-attachments/assets/16a85d1b-c430-4e8d-9f3c-8bd75eb1319c" />
<img width="427" height="200" alt="image" src="https://github.com/user-attachments/assets/2757cae9-9263-4719-881a-54eca5aeaf43" />
<img width="415" height="115" alt="image" src="https://github.com/user-attachments/assets/0f2b025a-5c47-441f-9168-85c229b19ae2" />
<img width="407" height="107" alt="image" src="https://github.com/user-attachments/assets/3846dcd2-afc3-4075-945d-6f7f5322e550" />
