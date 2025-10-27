
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
        likes: 0,
        dislikes:0,
        handleLike:() =>{
          this.setState((prevState) => ({
            likes: prevState.likes + 1
          }));
        },
        handleDislike:() =>{
          this.setState((prevState) => ({
            dislikes: prevState.dislikes + 1
          }))
        }
      }
  }
  render() {
    return (
     <div  className='content-rating'>
      <h1>Computer Communication Development Institute</h1>
        <p>
  <i className="text-sky-700 font-semibold">Computer Communication Development Institute</i> (CCDI) is a leading
  institution dedicated to shaping future innovators in <strong>programming</strong>, <strong>networking</strong>, and
  emerging <strong>technologies</strong>. Our programs blend strong theoretical foundations with practical, hands-on
  experiences to equip students with the skills needed to build secure networks, develop efficient applications, and
  explore fields like AI, cloud computing, and cybersecurity.
</p>

<p>
  Beyond academics, CCDI promotes a holistic learning environment that values <strong>sports, wellness</strong>, and
  personal growth. Through various campus events, competitions, and fitness programs, students strengthen teamwork,
  leadership, and problem-solving skills while maintaining a healthy, active lifestyle.
</p>

<p>
  With a focus on <strong>technology-driven learning</strong> and an engaging community, CCDI empowers students to
  succeed in today’s fast-paced digital world. Whether you aim to be a software developer, network professional, or tech
  innovator, CCDI provides the guidance, resources, and experience to help you achieve your goals.
</p>

        <div className='rating-buttons'>
          <button className='like-button' onClick={this.state.handleLike}>
            Like ({this.state.likes})
          </button>
          <button className='dislike-button' onClick={this.state.handleDislike}>
            Dislike ({this.state.dislikes})
          </button>
        </div>
     </div>
    );
  }
}

export default ContentRating;