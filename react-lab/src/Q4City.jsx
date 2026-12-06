import React from "react";

export default class City extends React.Component {
  constructor(props) {
    super(props);
    this.state = { city: "Mysore" };
    console.log("1. constructor");
  }
  static getDerivedStateFromProps(props, state) {
    console.log("2. getDerivedStateFromProps");
    return null;
  }
  componentDidMount() {
    console.log("4. componentDidMount");
    setTimeout(() => this.setState({ city: "Bangalore" }), 2000);
  }
  shouldComponentUpdate() {
    console.log("5. shouldComponentUpdate");
    return true;
  }
  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("7. getSnapshotBeforeUpdate (previous city: " + prevState.city + ")");
    return null;
  }
  componentDidUpdate() {
    console.log("8. componentDidUpdate");
  }
  render() {
    console.log("3/6. render");
    return <h1>City: {this.state.city}</h1>;
  }
}
// Use in App.jsx:  <City />   (open browser console to see the order)
