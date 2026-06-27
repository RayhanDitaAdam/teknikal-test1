import { useEffect, useState, useRef } from "react";

const App = () => {
  const [task, setTask] = useState([]);
  const [title, setTitle] = useState('')
  const [deskripsi, setDesc] = useState('')
  const [status, setStatus] = useState(false)

  useEffect(() => {
    fetchTask();
  }, [])

  const fetchTask = () => {
    fetch('http://localhost:3001/api/tasks')
    .then((res) => res.json())
    .then((data) => {
      console.log(data.task)
        setTask(data.task)
      console.log(task)
    })
    .catch((err) => console.log('Gagal mengambil data:', err))
  }

  const handleAddTask = (e) => {
    e.preventDefault();

    if(!title.trim()) return;

    fetch('http://localhost:3001/api/task', {
      method : 'POST',
      headers: {'Content-Type' : 'application/json'},
      body: JSON.stringify({title : title, deskripsi: deskripsi, status : status})
    })
    .then((res) => res.json())
    .then((newTask) => {
      setTask((prev) => [...prev, newTask]);
    })
    .catch((err) => console.error("Gagal menambah data"))
  }

const handledDeleteTask = (id) => {
  fetch(`${'http://localhost:3001/api/task'}/${id}`, {
    method : 'DELETE'
  })
  .then((res) => {
    if (res.ok) {
      setTask((prev) => prev.filter((task) => task.id !== id));
    }
  })
  .catch((err) => console.log('Gagal menghapus task', err))
}

return (
  <>
  <div>
    <div>
      <h1>CRUD Simple</h1>
      <form onSubmit={handleAddTask}>
        <input type="text" placeholder="Ketik task" value={title} onChange={(e) => setTitle(e.target.value)}/>
        <input type="text" placeholder="Ketik task" value={deskripsi} onChange={(e) => setDesc(e.target.value)}/>
        <button type="submit">Add New Task</button>
        <hr />
      </form>
      <ul>
        {
          task.task?.map((test) => {
            <li key={test.id}>
              <span>{test.title}</span>
              <span>{test.deskripsi}</span>
              <span>{test.status}</span>
              <button onChange={(e) => handledDeleteTask(test.id)}>Delete Task</button>
            </li>
          })
        }
      </ul>
    </div>
  </div>
  </>
)
}
export default App