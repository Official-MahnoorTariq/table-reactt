import Five from "./components/Five";
import Four from "./components/Four";
import Heading from "./components/Heading";
import Label from "./components/Label";
import One from "./components/One";
import Six from "./components/Six";
import Table from "./components/Table";
import Three from "./components/Three";
import Title from "./components/Title";
import Two from "./components/Two";

export default function App(){
  return(
    <>
    <Title/>
    <Heading/>
    <Label/>
    <div>
      <Table/>
      <One/>
      <Two/>
      <Three/>
      <Four/>
      <Five/>
      <Six/>
       </div>
    </>
  );
}