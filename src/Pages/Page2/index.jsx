//ReactLifeCycle
import ReactDOM from "react-dom/client";
import React, { Component } from "react";
import { Link, BrowserRouter } from "react-router-dom";

export default class App extends Component {
  constructor(props) {
    super(props);
    console.log("constructor")
    this.state = {
      count: 0,
      
    };
    this.onclick = () => {
      this.setState({
        count: this.state.count + 1,
      });
    };
  }

  
  componentDidMount() {
    console.log("componentDidMount");
  }
  componentDidUpdate() {
    console.log("componentDidUpdate");
  }
  componentWillUnmount() {
    console.log("componentWillUnmount");
  }

  render() {
    console.log("render");
    return (
      <div>
        <h1>Count: {this.state.count}</h1>
        <button onClick={this.onclick}>Increment</button>
        <hr />
        <Link to="/">Home Page</Link>
      </div>
    );
  }
}
