import React, { useState } from 'react'

function SearchFilter() {
    const[name, setName] = useState("")
    const users = ["Rachit", "Rahul", "Aman", "Sneha", "Priya"]

    
    return (
        <div>
            
                <input type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder='Search for users'
                />
            
            <ul>
                {users.filter(user => user.toLowerCase().includes(name.toLowerCase()))
                .map((user,index) =>(
                    <li key={index}>{user}</li>
                ))
                }
            </ul>
        </div>
    )
}

export default SearchFilter
