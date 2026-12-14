import React, { Component } from 'react'

export default class ReactLife extends Component {
    
    constructor(props)
    {
        super(props)
        this.state={
            name:'Vijay'
        }
        console.log('constructor')
    }
  render() {
    console.log('render')
    return (
      <div>
        <h1>Name is {this.state.name}</h1>
        
      </div>
    )
  }
}
