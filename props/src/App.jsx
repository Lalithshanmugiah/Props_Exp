import ProfileCard from "./profilecard";
import "./App.css";

function App() {
  return (
    <div className="container">
      <ProfileCard
        name="Lalith"
        role="Frontend Developer"
        image="https://i.pravatar.cc/150?img=3"
      />

      <ProfileCard
        name="Deva"
        role="UI/UX Designer"
        image="https://i.pravatar.cc/150?img=5"
      />

      <ProfileCard
        name="Arun"
        role="React Learner"
        image="https://i.pravatar.cc/150?img=8"
      />
    </div>
  );
}

export default App;