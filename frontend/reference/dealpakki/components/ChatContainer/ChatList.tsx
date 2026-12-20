// Purpose. Shows and filters the chat preview list.
  'use client'
  // Import React components and hooks for rendering and state.
  import React, { useState } from "react";
  // Import BuyerEntry from ./BuyerEntry so this file can reuse that local module.
  import BuyerEntry from "./BuyerEntry";
  // Import ChatSearch from ./ChatSearch so this file can reuse that local module.
  import ChatSearch from "./ChatSearch";

  // State holds the filtered array.
  const ChatList = () => {
    // Set BuyerListData to a list of 2 entries.
    const BuyerListData = [
      {
        name: "Taha",
        product: "Product A",
        lastMessage: "This is the most recent message.",
        timestamp: new Date("2023-10-17T10:00:00"),
      },
      {
        name: "Hadi",
        product: "Samsung Galaxy A10",
        lastMessage: "Hey! It's still available.",
        timestamp: new Date("2023-10-16T09:00:00"),
      },
    ];
    

    // React stores searchResults across renders. setSearchResults updates the state and requests a render.
    const [searchResults, setSearchResults] = useState(BuyerListData);

    // Define the search event handler receiving text. Its body performs the action when the event occurs.
    const handleSearch = (text) => {
      // Only run this branch when text.trim() === "" evaluates to true, the else branch handles the other case.
      if (text.trim() === "") {
        // If the search bar is empty, show all messages (initial data)
        // BuyerListData supplies the entries.
        setSearchResults(BuyerListData);
      } else {
        // Filter the messages based on the search text
        const filteredResults = BuyerListData.filter((item) =>
          item.name.toLowerCase().includes(text.toLowerCase())
        );
        // Call setSearchResults to update search results state.
        setSearchResults(filteredResults);
      }
    };

    // The search handler filters the sample data, and the JSX maps entries to BuyerEntry.
    return (
      <div className="max-w-[385px] p-4">
        <div className=" pb-[20px] ">
          {/* Render the reusable ChatSearch component with onSearch props. */}
          <ChatSearch onSearch={handleSearch} />
        </div>
        {/* Render a repeated interface element for each item in the collection. */}
        {searchResults.map((item) => (
          <BuyerEntry
            key={item.name}
            image="IMAGE"
            name={item.name}
            product={item.product}
            lastTime={item.timestamp.toDateString()}
            lastMessage={item.lastMessage}
            unreads="3"
          />
        ))}
      </div>
    );
  };

  // Export ChatList as the default value of this module.
  export default ChatList;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - MOCK DATA
// ------------------------------------------------------------
// BuyerListData contains fixed names and last messages. There is no API or
// socket integration.
//
// ISSUE 2 - ROW KEYS
// ------------------------------------------------------------
// item.name may not be unique. Use a conversation ID.
//
// ISSUE 3 - NO CONVERSATION SELECTION
// ------------------------------------------------------------
// The selected conversation is not sent to ChatWindow.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
