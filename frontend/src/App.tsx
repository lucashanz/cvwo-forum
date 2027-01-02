import { useState } from 'react'
import './App.css'

type TopicCardProps = {
  title: string
  description: string
  onOpen: () => void
}

function TopicCard(props: TopicCardProps) {
  return (
    <article className="topic-card">
      <h3>
        <button
          type="button"
          className="topic-title-button"
          onClick={props.onOpen}
        >
          {props.title}
        </button>
      </h3>
      <p>{props.description}</p>
    </article>
  )
}

const topics = [
  {
    id: 1,
    name: 'Modules',
    description: 'Learning is never easy.',
  },
  {
    id: 2,
    name: 'Campus Life',
    description: 'Authentic Uni Experiences!',
  },
  {
    id: 3,
    name: 'Food',
    description: 'Nom nom nom',
  },
]

const posts = [
  {
    id: 1,
    topicId: 2,
    title: 'Aggressive chicken found on campus!',
    body: 'Got chased by one near my hall. Has anyone else encountered it?',
    authorUsername: 'User123',
  },
  {
    id: 2,
    topicId: 2,
    title: 'Quiet places to study?',
    body: 'Looking for somewhere quiet to study during the afternoon.',
    authorUsername: 'User678',
  },
  {
    id: 3,
    topicId: 1,
    title: 'How should I prepare for CS2030S?',
    body: 'Any advice on what to revise before the semester starts?',
    authorUsername: 'User456',
  },
]
function App() {
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null)

  const selectedTopic = topics.find(
    (topic) => topic.id === selectedTopicId
  )

  if (selectedTopic) {
    const topicPosts = posts.filter(
    (post) => post.topicId === selectedTopic.id
    )
    return (
      <main className="forum-page">
        <h1>CVWO Forum</h1>

        <button
          type="button"
          onClick={() => setSelectedTopicId(null)}
        >
          ← Back to topics
        </button>

        <h2>{selectedTopic.name}</h2>
        <p>{selectedTopic.description}</p>

        <h3>Posts</h3>
        <div className="post-list">
          {topicPosts.length === 0 ? (
            <p>No posts in this topic yet.</p>
          ) : (
          topicPosts.map((post) => (
            <article className="post-card" key={post.id}>
              <p className="post-meta">{post.authorUsername}</p>
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </article>
          ))
          )}
        </div>
      </main>
    )
  }

  return (
    <main className="forum-page">
      <h1>CVWO Forum</h1>
      <h2>Discussion Topics</h2>

      <div className="topic-grid">
        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            title={topic.name}
            description={topic.description}
            onOpen={() => setSelectedTopicId(topic.id)}
          />
        ))}
      </div>
    </main>
  )
}
export default App