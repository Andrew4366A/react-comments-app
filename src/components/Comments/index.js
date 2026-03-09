import { Component } from "react";
import "./index.css";
import { v4 } from "uuid";
import CommentItem from "../CommentItem";

const initialContainerBackgroundClassNames = [
  "amber",
  "blue",
  "orange",
  "emerald",
  "teal",
  "red",
  "light-blue",
];

class Comments extends Component {
  state = {
    nameInput: "",
    commentInput: "",
    commentList: [],
    errorMessage: "",
  };

  componentDidMount() {
    const storedComments = localStorage.getItem("comments");

    if (storedComments) {
      const parsed = JSON.parse(storedComments);
      this.setState({
        commentList: parsed.map((c) => ({
          ...c,
          date: c.date ? new Date(c.date) : new Date(),
        })),
      });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.commentList !== this.state.commentList) {
      const toStore = this.state.commentList.map((c) => ({
        ...c,
        date: c.date instanceof Date ? c.date.toISOString() : c.date,
      }));
      localStorage.setItem("comments", JSON.stringify(toStore));
    }
  }

  deleteComment = (commentId) => {
    const { commentList } = this.state;

    this.setState({
      commentList: commentList.filter((comment) => comment.id !== commentId),
    });
  };

  toggleIsLiked = (id) => {
    this.setState((prevState) => ({
      commentList: prevState.commentList.map((each) => {
        if (id === each.id) {
          return { ...each, isLiked: !each.isLiked };
        }
        return each;
      }),
    }));
  };

  renderCommentsList = () => {
    const { commentList } = this.state;

    return commentList.map((each) => (
      <CommentItem
        key={each.id}
        commentDetails={each}
        toggleIsLiked={this.toggleIsLiked}
        deleteComment={this.deleteComment}
      />
    ));
  };

  onAddComment = (e) => {
    e.preventDefault();
    const { nameInput, commentInput } = this.state;
    const name = nameInput.trim();
    const comment = commentInput.trim();

    if (name === "" || comment === "") {
      this.setState({
        errorMessage: "Please enter your name and comment",
      });
      return;
    }

    this.setState({ errorMessage: "" });
    const initialContainerBackgroundClassName = `initial-container ${
      initialContainerBackgroundClassNames[
        Math.ceil(
          Math.random() * initialContainerBackgroundClassNames.length - 1,
        )
      ]
    }`;
    const newComment = {
      id: v4(),
      name,
      comment,
      date: new Date(),
      isLiked: false,
      initialClassName: initialContainerBackgroundClassName,
    };
    this.setState((prevState) => ({
      commentList: [...prevState.commentList, newComment],
      nameInput: "",
      commentInput: "",
    }));
  };

  onChangeCommentInput = (e) => {
    this.setState({
      commentInput: e.target.value,
    });
  };

  onChangeNameInput = (e) => {
    this.setState({
      nameInput: e.target.value,
    });
  };

  render() {
    const { nameInput, commentInput, commentList, errorMessage } = this.state;

    return (
      <div className="app-container">
        <div className="comments-container">
          <h1 className="app-heading">Comments</h1>
          <div className="comments-inputs">
            <form className="form" onSubmit={this.onAddComment}>
              <p className="form-description">
                Say something about 4.0 Technologies
              </p>
              <input
                type="text"
                className="name-input"
                placeholder="Your Name"
                value={nameInput}
                onChange={this.onChangeNameInput}
              />
              <textarea
                placeholder="Your Comment"
                className="comment-input"
                value={commentInput}
                onChange={this.onChangeCommentInput}
                rows="6"
              />
              {errorMessage && (
                <p className="error-message">{errorMessage}</p>
              )}
              <button type="submit" className="add-button">
                Add Comment
              </button>
            </form>
            <img
              className="image"
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
            />
          </div>
          <hr className="line" />
          <p className="heading">
            <span className="comments-count">{commentList.length}</span>Comments
          </p>

          <ul className="comments-list">{this.renderCommentsList()}</ul>
        </div>
      </div>
    );
  }
}
export default Comments;
