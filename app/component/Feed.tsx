import Post from "./Post";

const Feed = () => {
  return (
    <div className="p-4 bg-white rounded-lg flex flex-col gap-12 shadow-md">
      <Post/>
      <Post picUrl="https://images.pexels.com/photos/34357769/pexels-photo-34357769.jpeg"/>
      <Post picUrl="https://images.pexels.com/photos/34229770/pexels-photo-34229770.jpeg"/>
      <Post/>
      <Post/>
      <Post/>
      <Post/>
    </div>
  )
}

export default Feed;