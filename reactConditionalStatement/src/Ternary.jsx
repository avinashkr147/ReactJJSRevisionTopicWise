function MissedGoal() {
    return <h1>MISSEDG !!</h1>;
  }
  
  function MadeGoal() {
    return <h1>GoalG !!</h1>;
  }
 
  function G(props) {
    const isGoal = props.isGoal;
    return (
      <>
        { isGoal ? <MadeGoal/> : <MissedGoal/> }
      </>
    );
  }

  export default G