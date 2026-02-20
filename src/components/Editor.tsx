import { useRef, useState, useEffect } from 'react';
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api.js';
import '../index.css'

export const Editor = ()=>{

    const [editor,setEditor] = useState<monaco.editor.IStandaloneCodeEditor | null>(null);
    const [code, setCode] = useState<string>()
    const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null)
    const monacoEl = useRef(null);

    useEffect(()=>{

        if(monacoEl.current)
        {

            if(editorRef.current) return;
                // setEditor((editor)=>{
                //     if(editor) return editor;

                //     return monaco.editor.create(monacoEl.current!,{
                //         value: ['function x() {', '\tconsole.log("Hello world!");', '}'].join('\n'),
				// 	language: 'typescript'
                //     });
                // });
                editorRef.current =monaco.editor.create(monacoEl.current!,{
                        value: ['function x() {', '\tconsole.log("Hello world!");', '}'].join('\n'),
				 	language: 'typescript'
                     });
        }

    return () => {editorRef.current?.dispose()
editorRef.current = null }}
,[monacoEl.current])

    return <div className = 'editor-content' ref ={monacoEl}></div>
    
}