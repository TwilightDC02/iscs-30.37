import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

export default function Form(){
    // Done to update the form fields and data
    const [formInfo, setFormInfo] = useState({
        email: "",
        firstName: "",
        lastName: "",
        phoneNumber: ""
    });

    // Updates the formInfo state when an input field changes
    const handleFormChange = (e) => {
        const {name, value} = e.target;
        setFormInfo(prevState => ({
            ...prevState,
            [name]: value
        }));
    }

    // Handles form submission
    const handleSubmit = (e) => {
        e.preventDefault(); // Stops page from refreshing  
        console.log(formInfo);
    }

    // Resets form fields
    const handleReset = () => {
        setFormInfo({
            email: "",
            firstName: "",
            lastName: "",
            phoneNumber: ""
        });
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center gap-2">
            <Input name="email" type="email" placeholder="example@example.com" value={formInfo.email} onChange={handleFormChange}/>
            <Input name="firstName" type="text" placeholder="John" value={formInfo.firstName} onChange={handleFormChange}/>
            <Input name="lastName" type="text" placeholder="Doe" value={formInfo.lastName} onChange={handleFormChange}/>
            <Input name="phoneNumber" type="tel" pattern="[0-9]{4}-[0-9]{3}-[0-9]{4}" placeholder="09XX-XXXX-XXX" value={formInfo.phoneNumber} onChange={handleFormChange}/>
            <div className="flex flex-row gap-2">
                <Button type="submit">Submit</Button>
                <Button type="reset" onClick={handleReset}>Reset</Button>
            </div>
            <p>Email: {formInfo.email}</p>
            <p>First Name: {formInfo.firstName}</p>
            <p>Last Name: {formInfo.lastName}</p>
            <p>Phone Number: {formInfo.phoneNumber}</p>
        </form>
    )
}