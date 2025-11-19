
function Home({ dataname, dataage }) {  // Props ko destructure kiya
  return (
    <>
      <h1>Welcome to Home</h1>
      <h1>NAME: {dataname}</h1>
      <h1>AGE: {dataage}</h1>
    </>
  );
}

export default Home;
