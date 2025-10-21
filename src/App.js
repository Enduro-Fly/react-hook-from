import { useForm } from "react-hook-form";
function App() {
  const { register,
    handleSubmit,
    formState: { errors },
    reset, } = useForm();
  function onSubmit(data) {
    console.log(data);
    reset();
  }


  return (
    <div className="App">
      <h2>форма регстрации</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register('username', {
          required: 'поле не заполнено',
          minLength: 2,
          maxLength: 20,
          
        })}
          placeholder="имя пользователя"
        />
        {errors.username && (
          <p style={{ color: 'red' }}>{errors.username.message}</p>
        )}
        <br />
        <input {...register('marks', {
          required: 'поле не заполнено',
        })}
          placeholder="оценка"
        />
        {errors.marks && <p style={{ color: 'red' }}>{errors.marks.message}</p>}
        <br />
        <input {...register('comment', {
          required: 'поле не заполнено',
          minLength: 10,

        })} placeholder="комментарии" />
        {errors.comment && <p style={{ color: 'red' }}>{errors.comment.message}</p>}
          
      
        <button type="submit">зарегистрироваться</button>
      </form>
    </div >
  );
}

export default App;