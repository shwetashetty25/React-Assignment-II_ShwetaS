import React, { useState } from 'react';
const Student = ({ name, age, course }) => (
  <div style={{ margin: '8px', padding: '10px', border: '1px solid #000', borderRadius: '5px', width: '200px' }}>
    <p style={{ margin: '0', fontWeight: 'bold' }}>{name}</p>
    <p style={{ margin: '0' }}>{age} | {course}</p>
  </div>
);
const App = () => {
  const [students, setStudents] = useState([
    { id: 1, name: 'Ava', age: 20, course: 'Math' },
    { id: 2, name: 'Liam', age: 22, course: 'History' },
    { id: 3, name: 'Mia', age: 19, course: 'Bio' }
  ]);
  const [input, setInput] = useState({ name: '', age: '', course: '' });

  const handleChange = (e) => setInput(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.name || !input.age || !input.course) return;

    setStudents([{ id: Date.now(), name: input.name, age: +input.age, course: input.course }, ...students]);
    setInput({ name: '', age: '', course: '' });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input name="name" placeholder="Name" value={input.name} onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" value={input.age} onChange={handleChange} required style={{ width: '60px' }} />
        <input name="course" placeholder="Course" value={input.course} onChange={handleChange} required />
        <button type="submit">Add Student</button>
      </form>

      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {students.map(s => <Student key={s.id} {...s} />)}
      </div>
    </div>
  );
};

export default App;
