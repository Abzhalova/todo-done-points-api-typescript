import React from "react";
import "./Home.scss";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setTodos } from "../../../redux/todoSlice";
import { addToDone, removeFromDone } from "../../../redux/doneSlice";
import { decrementPoints, incrementPoints } from "../../../redux/pointsSlice";
import type { AppDispatch } from "../../../redux";
import type { RootState } from "../../../redux";

const API_URL = import.meta.env.VITE_API_URL as string;

interface Todo {
  id: string | number;
  name: string;
  comment?: string ;
}

interface DoneItem {
  id: string | number;
  name: string;
  comment?: string;
}

export const fetchTodos = () => async (dispatch: AppDispatch) => {
  try {
    const response = await axios.get<Todo[]>(API_URL );
    console.log("API response:", response.data);
    dispatch(setTodos(response.data));
  } catch (error) {
    console.error("Fetch error:", error);
  }
};

const Home: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const todos = useSelector((state: RootState) => state.todo.todos);
  const done = useSelector((state: RootState) => state.done.done);
  const points = useSelector((state: RootState) => state.points.points);

  const handleDone = (todo: Todo) => {
    dispatch(addToDone(todo));
    dispatch(incrementPoints());
  };

  const handleDelete = (doneItem: DoneItem) => {
    dispatch(removeFromDone(doneItem.id));
    dispatch(decrementPoints());
  };

  return (
    <section id="home">
      <div className="container">
        <div className="home">
          <div className="home--text">
            <h2>Get random task</h2>
            <p>Select category</p>
            <button onClick={() => dispatch(fetchTodos())}>Get </button>
            <h2> Your points: {points}</h2>
          </div>
          <div className="home--todo">
            <h2>Todo</h2>
            <div>
              {todos.map((todo) => (
                <div key={todo.id} className="home--todo__list">
                  <div>
                    <h3>{todo.name}</h3>
                    <p>{todo.comment}</p>
                  </div>
                  <button onClick={() => handleDone(todo)}>Done</button>
                  <button>Cancel</button>
                </div>
              ))}
            </div>
          </div>
          <div className="home--done">
            <h2>Done</h2>
            <div>
              {done.map((done) => (
                <div key={done.id} className="home--done__list">
                  <div>
                    <h3>{done.name}</h3>
                    <p>{done.comment}</p>
                  </div>
                  <button onClick={() => handleDelete(done)}>DELETE</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
