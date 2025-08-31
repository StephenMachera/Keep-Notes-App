import React from "react";

function CreateArea(props) {
  const [noteContent,setNoteContent]=React.useState({
    title:"",
    content:""
  });
  function handleSubmit(e){
    setNoteContent({
      title:"",
      content:""
    })
    e.preventDefault();
  }
  function handleChange(e){
    const {name,value}=e.target;
    setNoteContent(prevValue=>{
      if(name==="title"){
        return{
          title:value,
          content:prevValue.content
        }
      }else if(name==="content"){
        return{
          title:prevValue.title,
          content:value
        }
      }
      
    });
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange}value={noteContent.title} />
        <textarea name="content" placeholder="Take a note..." rows="3" onChange={handleChange} value={noteContent.content} />
        <button onClick={()=>{
          props.handleClick(noteContent);
        }}>Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
