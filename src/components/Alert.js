import React from 'react'

export default function Alert(props) {

    // Alert message change to captalize
    const captalize = (word)=>{
        const lower = word.toLowerCase();
        return lower.charAt(0).toUpperCase()+lower.slice(1);
    }
    
    return (
        props.alert && <div className="alertBox">
            <div className={`alert alert-${props.alert.type} alert-dismissible fade show m-0`} role="alert">
                <strong>{captalize(props.alert.type)}</strong>:  {props.alert.msg}.
            </div>
        </div>
    )
}