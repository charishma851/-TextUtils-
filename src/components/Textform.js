import React, { useState } from 'react'

export default function Textform(props) {

    const [text, setText] = useState("");

    const uppercasehandler = () => {
        let newtext = text.toUpperCase();
        setText(newtext);
        props.showAlert("converted to uppercase","success")

    }
    const lowercasehandler = () => {
        let newtext = text.toLowerCase();
        setText(newtext);
          props.showAlert("converted to lowercase","success")

    }

    const handlechange = (event) => {
        setText(event.target.value);
    }
    
    const clearhandler=()=>{
        let newtext=" ";
        setText(newtext)
          props.showAlert("text bar is cleared","success")
    }
    const copyhandler=()=>{
       
        navigator.clipboard.writeText(text);
          props.showAlert("text is copied","success")
    }
   const handleExtraspace = () => {
    let newtext = text.split(/\s+/);
    setText(newtext.join(" "));
     props.showAlert("Extra space is cleared","success")
      
}


    return (
        <div className="container" style={{color:props.mode==='dark'?'white':'black'}}>
            <h1 >{props.heading}</h1>

            <div className="mb-3">
                <textarea
                    className="form-control" id="myBox" rows="7" value={text}onChange={handlechange} placeholder="enter text here"
                     style={{backgroundColor:props.mode==='dark'?'#051b49':'white',color:props.mode==='dark'?'white':'black'}} ></textarea>
            </div>

            <button className="btn btn-primary me-2 " onClick={uppercasehandler}>Convert to uppercase</button>
            <button className="btn btn-primary me-2" onClick={lowercasehandler}>Convert to lowercase</button>
            <button className="btn btn-primary me-2" onClick={clearhandler}>Clear text</button>
            <button className="btn btn-primary me-2" onClick={copyhandler}>Copy text</button>
            <button className="btn btn-primary me-2" onClick={handleExtraspace}>clear extra space</button>
            
            <div className="container-my3"   style={{backgroundColor:props.mode==='dark'?'#051b49':'white' }}> 
                <h1>Your text summary</h1>
                <p>{text.split(" ").length} words and {text.length} characters</p>
                
                <p >{0.004*((text.trim().split(" ")).filter(function (element) {
                    return element !== "";
                })).length} words and {text.length} characters </p>

                <h2>Preview</h2>

                <p>{text.length>0?text:"enter something in the text box"}</p>
            </div>

        </div>
    )
}