import React, { useState } from 'react'

function NameAndEmail() {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [submittedData, setSubmittedData] = useState([])


    const handleSubmit = (e) =>{
        e.preventDefault()
        setSubmittedData([...submittedData , {name, email}])
        setName("")
        setEmail("")
    }
    
    return (
        <div>
            <h1>User Form</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <label>Email:</label>
                    <input type="emial"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <button 
                type='submit'
                >Submit</button>

                <h2>Submitted Data</h2>
                <ul>
                    {submittedData.map((data, index) =>(
                        <li key={index}>{data.name}, {data.email}</li>
                    ))}
                </ul>

            </form>
        </div>
    )
}

export default NameAndEmail
