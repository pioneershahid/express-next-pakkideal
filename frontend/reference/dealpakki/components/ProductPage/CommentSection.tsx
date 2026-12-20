// Purpose. Provides the listing comments view.
import { useState } from 'react'
// Import React components and hooks for rendering and state.
import React from 'react'
// Import { CommentSection} from the react-comments-section package.
import { CommentSection} from 'react-comments-section'
// Import side effects from the react-comments-section/dist/index.css package.
import 'react-comments-section/dist/index.css'

// Define the CommentsSection React component. It returns the interface rendered by its caller.
const CommentsSection = () => {
  // Set data to a list of 1 entries.
  const data =[
    {
      userId: '02b',
      comId: '017',
      fullName: 'Hadi Khan',
      userProfile: 'https://www.linkedin.com/in/riya-negi-8879631a9/',
      text: 'I think you have a point🤔',
      avatarUrl: 'https://ui-avatars.com/api/name=Lily&background=random',
      replies: []
    }
  ]

  // JSX passes the data and options into the comment display.
  return (
     <CommentSection
    currentUser={{
      currentUserId: '01a',
      currentUserImg:
        'https://ui-avatars.com/api/name=Riya&background=random',
      currentUserProfile:
        'https://www.linkedin.com/in/riya-negi-8879631a9/',
      currentUserFullName: 'Riya Negi'
    }}
    logIn={{
      loginLink: 'http://localhost:3000/',
      signupLink: 'http://localhost:3000/'
    }}
    commentData={data}
    onSubmitAction={(data: {
      // Required user id field with type string.
      userId: string
      // Required com id field with type string.
      comId: string
      // Required avatar url field with type string.
      avatarUrl: string
      // Optional user profile field with type string.
      userProfile?: string
      // Required full name field with type string.
      fullName: string
      // Required text field with type string.
      text: string
      // Required replies field with type any.
      replies: any
      // Required comment id field with type string.
      commentId: string
    }) => console.log('check submit, ', data)}
    currentData={(data: any) => {
      // Write diagnostic information to the developer console.
      console.log('curent data', data)
    }}
  />
  )
}

// The component setup prepares the comments UI input.
export default CommentsSection;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - STATIC COMMENTS AND USER
// ------------------------------------------------------------
// The library receives fixed sample comments and user information, without
// loading comments for the actual product.
//
// ISSUE 2 - COMMENTS NOT PERSISTED
// ------------------------------------------------------------
// Changes are logged instead of being saved by a backend endpoint.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
