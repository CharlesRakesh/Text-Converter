import React, {useState} from 'react';


export default function TextForm(props) {

    // Text Convert to UpperCase
    const handleUpClick = ()=>{
        let newText = text.toUpperCase();
        setText(newText);
    }

    // Text Convert to LowerCase
    const handleLoClick = ()=>{
        let newText = text.toLowerCase();
        setText(newText);
    }

    // Text Convert to Clear Text
    const handleclearClick = ()=>{
        let newText = '';
        setText(newText);
    }

    // Text Convert to Remove Extra Space
    const handleRemoveSpace = ()=>{
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
    }

    // Text Convert to Copy Text
    const handleCopy = ()=>{
        let text = document.getElementById("textArea");
        text.select();
        navigator.clipboard.writeText(text.value);
    }

    // TextArea OnChange
    const handleOnChange = (event)=>{ 
        setText(event.target.value);
    }

    const [text, setText] = useState('');

    return (
        <div className="Home">
            <div className="container">
                <div className="row">
                    <div className="pt-5">
                        <h1 className="text-start mb-4">{props.formHeading}</h1>
                        <textarea className="form-control mt-4 mb-4" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark' ? '#121212' : 'white', color: props.mode === 'dark' ? 'white' : 'black'}} id="textArea" rows="10"></textarea>
                        <div className="container">
                            <div className="row">
                                <div className="col text-start">
                                    <button disabled={text.length===0} type="button" className="btn btn-primary me-3 my-1" onClick={handleUpClick}>Convert to Uppercase</button>
                                    <button disabled={text.length===0} type="button" className="btn btn-primary me-3 my-1" onClick={handleLoClick}>Convert to Lowercase</button>
                                    <button disabled={text.length===0} type="button" className="btn btn-primary me-3 my-1" onClick={handleclearClick}>Clear Text</button>
                                    <button disabled={text.length===0} type="button" className="btn btn-primary me-3 my-1" onClick={handleRemoveSpace}>Revome Space</button>
                                    <button disabled={text.length===0} type="button" className="btn btn-primary me-3 my-1" onClick={handleCopy}>Copy Text</button>
                                </div>
                            </div>
                            <div className="row text-start pt-4">
                                <div className="col">
                                    <h3 className="mb-3">Your Text Summery</h3>
                                    <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} Words, {text.length} Characters</p>
                                </div>
                                <div className="col">
                                    <p>It takes time to reed {0.050 * text.split(" ").filter((element)=>{return element.length!==0}).length} Minutes</p>
                                </div>
                            </div>
                            <div className="row text-start pt-4">
                                <div className="col">
                                    <h3 className="mb-3">Preview Text</h3>
                                    <p>{text.length>0?text:"Nothis to preview."}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}