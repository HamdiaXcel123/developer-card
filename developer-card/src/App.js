import './App.css';


function App() {
  return (
    <div className='app'> 
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return(
    <div className='avatar-container'>
      <img src="myimage.jpg" alt="myimage" className='avatar' />
    </div>
  );
}

function Intro () {
  return(
    <div className = 'intro'>
    <h1>Alhassan Hamdia</h1>
    <p>I am a frontend developer passionate about learning more by building real world projects
      through collaborations and teamwork
    </p>
    </div>
    
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="React" emoji="💪" color="blue" />
      <Skill skill="HTML/CSS" emoji="👍" color="#E34F26" />
      <Skill skill="Node.js" emoji="🚀" color="#339933" />
      <Skill skill="JavaScript" emoji="✨" color="#F7DF1E" />
      <Skill skill="Bootstrap" emoji="🚀" color="#339699" />



    </div>
  );
}

function Skill (props) {
  return(
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
      
    
  );
}


export default App;
