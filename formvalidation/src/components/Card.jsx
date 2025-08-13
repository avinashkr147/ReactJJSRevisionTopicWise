import { useForm } from "react-hook-form";

export default function App() {
  const { register, handleSubmit } = useForm();
  const onSubmit = data => console.log(data);
   
  return (
    <>
  
    <form onSubmit={handleSubmit(onSubmit)}>
        <div>
              <label htmlFor="">firstName:</label>
      <input required {...register("firstName", { required: true, 
        maxLength: 20 ,
        minLength:{value:3,message:"at least name is 3 word"},
        
        })} />
          <label htmlFor="">firstName:</label>
      <input required {...register("firstName", { required: true, 
        maxLength: 20 ,
        minLength:{value:3,message:"at least name is 3 word"},
        
        })} />
        {errors.firstName && <p>errors.message</p>}
       
        </div>
      
      <br />
      <br />
      <label htmlFor="">lastName:</label>
      <input required {...register("lastName", { pattern: /^[A-Za-z]+$/i })} />
      <br /><br />
      <label htmlFor="">Enter ur age:</label>
      <input type="number" {...register("age", { min: 18, max: 99 })} />
      <br />
      <br />
      <button type="submit" >Submit</button>
    </form>
      </>

      
  );
}