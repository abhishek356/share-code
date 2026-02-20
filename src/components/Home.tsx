// import React from "react";
import { Editor } from "./Editor"
import '../index.css'
export default function(){

    return (<>
    <div className = "bg-[url(./Hero-Background-notecode.svg)] bg-no-repeat  bg-bottom bg-cover  w-screen h-screen font-san flex flex-col justify-start items-center home-container gap-1.5">
                <div className="flex flex-col  justify-start items-center  w-80 mt-10" >
                    {/* <div className = 'flex justify-center bg-amber-900'> */}
                    <img src="./NoteCodeLogo.svg" alt="NoteCodeLogo" style={{width:'100px', height:'auto', backgroundColor:''}}/>        

                    {/* </div> */} 
                <h1 className="text-center mt-7 text-2xl font-medium font-sans">Create & Share<br/>
                </h1>
                <h1 className = "text-center text-4xl font-semibold">Your Code easily</h1>
                       

                </div>
                 <div className="editor-container">
                                                <Editor/>

                        </div>
            
    </div>
    </>)
}

