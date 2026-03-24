import "./App.css";
import { useState } from "react";
function App() {
  return (
    <div>
      <div>Hi there</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <PostComponent
          profilePicture={
            "https://pbs.twimg.com/profile_images/2008945871422148610/kXcoBUB9_400x400.jpg"
          }
          name={"Manware"}
          userName={"@IamMarware"}
          date={"Apr 22"}
          discription={
            "The most dangerous thing in life is that you don’t know what you don't know"
          }
        />
        <PostComponent
          profilePicture={
            "https://pbs.twimg.com/profile_images/1599003507415166977/pRYwiTo3_400x400.jpg"
          }
          name={"Harkirat Singh"}
          userName={"@kirat_tw"}
          date={"Mar 19"}
          discription={
            "Huge Discount on Cohort 3.0. Grab the Deal right now!!!"
          }
          image = {"https://i.ytimg.com/vi/RKramRyUvHQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCixhyOMgIt3rE1HCzC7pyOwVVIbAhttps://i.ytimg.com/vi/RKramRyUvHQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCixhyOMgIt3rE1HCzC7pyOwVVIbAhttps://i.ytimg.com/vi/RKramRyUvHQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCixhyOMgIt3rE1HCzC7pyOwVVIbAhttps://i.ytimg.com/vi/RKramRyUvHQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCixhyOMgIt3rE1HCzC7pyOwVVIbAhttps://i.ytimg.com/vi/RKramRyUvHQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCixhyOMgIt3rE1HCzC7pyOwVVIbA"}
        />
      </div>
    </div>
  );
}

const style = {
  width: 500,
  backgroundColor: "#e8e8e8",
  borderRadius: 10,
  borderColor: "white",
  padding: 10,
};



function PostComponent({ profilePicture, name, userName, date, discription, image}) {
  const [liked, setLiked] = useState(false);
const [count, setCount] = useState(0);

function likeUnlike() {
  if (!liked) {
    setLiked(true);
    setCount(count + 1);
  } else if (liked){
    setLiked(false);
    setCount(0);
  }
}
  // creater's details
  return (
    <div style={style}>
      <div style={{ display: "flex" }}>
        <img
          src={profilePicture}
          style={{
            height: 30,
            width: 30,
            borderRadius: 50,
          }}
        ></img>
        <div style={{ display: "flex", marginTop: -8, marginLeft: 8 }}>
          <p style={{ fontWeight: "bold" }}>{name}</p>
          <img
            src={
              "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Twitter_Verified_Badge.svg/960px-Twitter_Verified_Badge.svg.png"
            }
            style={{ height: 16, width: 16, marginTop: 18, marginLeft: 3 }}
          />
          <p style={{ marginLeft: 6 }}>{userName} .</p>
          <p style={{ marginLeft: 4 }}>{date}</p>
        </div>
      </div>
      <p style={{ marginTop: -3 }}>{discription}</p>
      {image && <div>
        <img
          src={image}
          style={{ height: 200, borderRadius: 20, marginLeft: 60 }}
        />
      </div>}
      <button onClick={likeUnlike} style={{border : "none", backgroundColor : "#e8e8e8"}}><span><img src="https://static.thenounproject.com/png/2548750-200.png" style={{height:15}} alt="" /></span> {count}</button>
    </div>
  );
}
export default App;
