import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Note from "../components/Note";
import CreateArea from "../components/CreateArea";
import axios from "axios";

const apiURL="http://localhost:3000"
function Notes() {
  const[notes,setNotes]=React.useState([]);
  
    React.useEffect(()=>{
     async function fetchData() {
       try {
        const responce=await axios.get(`/get/Notes`);
        setNotes(responce.data);
      } catch (err) {
        console.log(err);
      }
     } fetchData()
    },[]);

  async function addNote(noteContent){
    const {title,content}=noteContent
    const result=await axios.post(`/post/note`,{title,content});

    if(result.status===201||result.status===200){
      console.log("The qoute have been posted successfully");
      const newNote=Array.isArray(result.data)?result.data[0]:result.data;
      setNotes(prevNotes=>[...prevNotes,newNote]);
    }else{
      console.log("failure to save the note");
    }
  }
  async function deleteNote(id){
    try {
      await axios.delete(`${apiURL}/delete/note/${id}`);
      setNotes(prevNotes=>{
      return prevNotes.filter((note,index)=>index!==id)
    })
    } catch (err) {
      console.log(err)
    }
    
  }
  return (
    <div>
      <Header />
      <CreateArea handleClick={addNote}/>
      {
        notes.map((note,index)=>{
          return <Note key={index} id={index} title={note.title} content={note.content} handleDelete={deleteNote} />
        })
      }
      <Footer />
    </div>
  );
}

export default Notes;
