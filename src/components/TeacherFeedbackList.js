import React, { useEffect, useState } from 'react';

const TeacherFeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:8080/api/feedback/all', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch feedback');
        }

        const data = await res.json();
        setFeedbacks(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchFeedbacks();
  }, []);

  return (
    <div className="card p-4 my-4">
      <h4> Teacher Feedback</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      <ul className="list-group">
        {feedbacks.map((fb) => (
          <li className="list-group-item" key={fb.id}>
            <strong>Title:</strong> {fb.title} <br />
            <strong>feedback:</strong> {fb.feedback} <br />
            <strong>Name:</strong> {fb.username} <br />
            <strong>Comment:</strong> {fb.comment}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TeacherFeedbackList;
