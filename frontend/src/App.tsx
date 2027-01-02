import './App.css'

type TopicCardProps = {
  title: string
  description: string
}

function TopicCard(props: TopicCardProps) {
  return (
    <article className="topic-card">
      <h3>{props.title}</h3>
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

function App() {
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
        />
      ))}
      </div>
    </main>
  )
}

export default App