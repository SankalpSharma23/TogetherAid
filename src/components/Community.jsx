// components/Community.jsx - CLEANED UP VERSION
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaGlobe, 
  FaMapMarkerAlt, 
  FaRobot,
  FaPaperPlane, 
  FaSmile, 
  FaMicrophone, 
  FaPaperclip,
  FaUsers,
  FaTimes,
  FaCommentDots,
  FaShieldAlt,
  FaUserPlus,
  FaEllipsisV,
  FaPoll,
  FaCamera,
  FaVideo,
  FaFile,
  FaMapPin,
  FaMusic,
  FaTrash,
  FaBellSlash,
  FaDownload,
  FaExclamationTriangle
} from 'react-icons/fa';
import Navbar from './navbar';
import Footer from './Footer';
import './Style/Community.css';

// Chat data - EMPTY CHATS
const chatData = [
  { 
    id: 1, 
    name: "World Chat", 
    type: "world", 
    icon: <FaGlobe />, 
    messages: [],
    members: ["You"],
    unread: 0
  },
  { 
    id: 2, 
    name: "Country Chat", 
    type: "country", 
    icon: <FaMapMarkerAlt />, 
    messages: [],
    members: ["You"],
    unread: 0
  },
  {
    id: 3,
    name: "AI Assistant", 
    type: "ai",
    icon: <FaRobot />,
    messages: [],
    members: ["You", "AI Assistant"],
    unread: 0
  }
];

// Enhanced emoji data
const emojis = ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗', '🤔', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬', '🙄', '😯', '😦', '😧', '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '🤐', '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕', '🤑', '🤠', '😈', '👿', '👹', '👺', '🤡', '💩', '👻', '💀', '☠️', '👽', '👾', '🤖', '🎃', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾'];

const Community = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [message, setMessage] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [showAttach, setShowAttach] = useState(false);
  const [showMembers, setShowMembers] = useState(false);
  const [chats, setChats] = useState(chatData);
  const [isRecording, setIsRecording] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const messageEndRef = useRef(null);
  const emojiRef = useRef(null);
  const attachRef = useRef(null);
  const menuRef = useRef(null);

  const currentChat = chats[activeTab];

  // Menu options for the 3-dot button
  const menuOptions = [
    { label: "Clear Chat", icon: <FaTrash />, action: () => {
      const updatedChats = [...chats];
      updatedChats[activeTab] = {
        ...updatedChats[activeTab],
        messages: []
      };
      setChats(updatedChats);
      setShowMenu(false);
    }},
    { label: "Mute Notifications", icon: <FaBellSlash />, action: () => {
      alert(`Notifications muted for ${currentChat.name}`);
      setShowMenu(false);
    }},
    { label: "Export Chat", icon: <FaDownload />, action: () => {
      alert(`Exporting chat from ${currentChat.name}`);
      setShowMenu(false);
    }},
    { label: "Report Issue", icon: <FaExclamationTriangle />, action: () => {
      alert(`Reporting issue in ${currentChat.name}`);
      setShowMenu(false);
    }}
  ];

  // Close popups when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (emojiRef.current && !emojiRef.current.contains(e.target)) {
        setShowEmoji(false);
      }
      if (attachRef.current && !attachRef.current.contains(e.target)) {
        setShowAttach(false);
      }
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      user: "You",
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedChats = [...chats];
    updatedChats[activeTab] = {
      ...updatedChats[activeTab],
      messages: [...updatedChats[activeTab].messages, newMessage],
      unread: 0
    };

    setChats(updatedChats);
    setMessage('');
    setShowEmoji(false);

    // Scroll to bottom when sending a new message
    setTimeout(() => {
      if (messageEndRef.current) {
        messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);

    // AI Response simulation
    if (currentChat.type === 'ai') {
      setTimeout(() => {
        const aiResponse = {
          id: Date.now() + 1,
          user: "AI Assistant",
          content: getAIResponse(message),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        const updatedWithAI = [...chats];
        updatedWithAI[activeTab] = {
          ...updatedWithAI[activeTab],
          messages: [...updatedWithAI[activeTab].messages, aiResponse]
        };
        setChats(updatedWithAI);

        // Scroll to bottom after AI response
        setTimeout(() => {
          if (messageEndRef.current) {
            messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }, 1000);
    }
  };

  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi')) {
      return "Hello! How can I assist you today? 😊";
    } else if (message.includes('help')) {
      return "I'm here to help! You can ask me about emergency resources, community guidelines, or how to use this platform.";
    } else if (message.includes('emergency')) {
      return "For emergencies, please contact local authorities immediately. I can help you find nearby resources if needed.";
    } else if (message.includes('thank')) {
      return "You're welcome! Let me know if you need anything else. 🤖";
    } else {
      return "I understand you're saying: '" + userMessage + "'. How can I help you with community resources or emergency information?";
    }
  };

  const addEmoji = (emoji) => {
    setMessage(prev => prev + emoji);
  };

  const handleAttachment = (type) => {
    const attachmentMessages = {
      poll: "📊 Poll created: 'What resources are needed most?'",
      camera: "📸 Photo attachment",
      audio: "🎵 Voice message recorded",
      video: "🎥 Video attachment",
      location: "📍 Location shared",
      documents: "📎 Document uploaded"
    };

    const attachmentMessage = {
      id: Date.now(),
      user: "You",
      content: attachmentMessages[type],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAttachment: true
    };

    const updatedChats = [...chats];
    updatedChats[activeTab] = {
      ...updatedChats[activeTab],
      messages: [...updatedChats[activeTab].messages, attachmentMessage]
    };

    setChats(updatedChats);
    setShowAttach(false);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className="community-page">
      <Navbar />
      
      <div className="community-container">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-header">
            <h2>Community Chat</h2>
            <button 
              className="icon-btn members-toggle"
              onClick={() => setShowMembers(!showMembers)}
              title="View Members"
            >
              <FaUsers className="larger-icon" />
            </button>
          </div>

          {/* Tabs */}
          <div className="tabs">
            {chats.map((chat, index) => (
              <button
                key={chat.id}
                className={`tab ${activeTab === index ? 'active' : ''} ${chat.type}`}
                onClick={() => setActiveTab(index)}
              >
                <span className="tab-icon">
                  {chat.icon}
                </span>
                <span className="tab-text">{chat.name}</span>
                {chat.unread > 0 && (
                  <span className="unread-badge">{chat.unread}</span>
                )}
              </button>
            ))}
          </div>

          {/* Chat List */}
          <div className="chat-list">
            <h4>Active Groups</h4>
            {chats.map((chat, index) => (
              <div
                key={chat.id}
                className={`chat-item ${activeTab === index ? 'active' : ''}`}
                onClick={() => setActiveTab(index)}
              >
                <div className={`chat-avatar ${chat.type}`}>
                  {chat.icon}
                </div>
                <div className="chat-details">
                  <div className="chat-name">{chat.name}</div>
                  <div className="chat-preview">
                    {chat.messages.length > 0 
                      ? (chat.messages[chat.messages.length - 1].content.length > 30 
                         ? chat.messages[chat.messages.length - 1].content.substring(0, 30) + '...' 
                         : chat.messages[chat.messages.length - 1].content)
                      : 'No messages yet'
                    }
                  </div>
                </div>
                <div className="chat-meta">
                  <div className="chat-time">
                    {chat.messages.length > 0 && chat.messages[chat.messages.length - 1].timestamp}
                  </div>
                  {chat.unread > 0 && (
                    <div className="unread-dot">{chat.unread}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Chat */}
        <div className="main-chat">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-info">
              <div className={`chat-icon ${currentChat.type}`}>
                {currentChat.icon}
              </div>
              <div>
                <h3>{currentChat.name}</h3>
                <p className="chat-status">
                  {currentChat.type === 'world' && '🌍 Global community • Connect with people worldwide'}
                  {currentChat.type === 'country' && '📍 Local community • People in your country'}
                  {currentChat.type === 'ai' && '🤖 AI Assistant • 24/7 Help & Support'}
                </p>
              </div>
            </div>
            <div className="header-actions">
              <button 
                className="icon-btn members-toggle"
                onClick={() => setShowMembers(!showMembers)}
                title="View Members"
              >
                <FaUsers className="larger-icon" />
              </button>
              
              {/* 3-dot menu button with dropdown */}
              <div className="menu-container" ref={menuRef}>
                <button 
                  className="icon-btn menu-toggle"
                  onClick={() => setShowMenu(!showMenu)}
                  title="More Options"
                >
                  <FaEllipsisV className="larger-icon" />
                </button>
                
                {showMenu && (
                  <div className="dropdown-menu">
                    {menuOptions.map((option, index) => (
                      <button
                        key={index}
                        className="menu-item"
                        onClick={() => option.action()}
                      >
                        <span className="menu-icon">{option.icon}</span>
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="messages-area">
            {currentChat.messages.length === 0 ? (
              <div className="no-messages">
                <FaCommentDots />
                <h4>No messages yet</h4>
                <p>Start the conversation in {currentChat.name}</p>
              </div>
            ) : (
              currentChat.messages.map(msg => (
                <div key={msg.id} className={`message ${msg.user === 'You' ? 'sent' : 'received'} ${msg.isAttachment ? 'attachment' : ''}`}>
                  {msg.user !== 'You' && <div className="sender">{msg.user}</div>}
                  <div className="message-content">
                    {msg.content}
                    {msg.isAttachment && (
                      <div className="attachment-preview">
                        {msg.content.includes('Poll') && <FaPoll className="attachment-icon" />}
                        {msg.content.includes('Photo') && <FaCamera className="attachment-icon" />}
                        {msg.content.includes('Voice') && <FaMusic className="attachment-icon" />}
                        {msg.content.includes('Video') && <FaVideo className="attachment-icon" />}
                        {msg.content.includes('Location') && <FaMapPin className="attachment-icon" />}
                        {msg.content.includes('Document') && <FaFile className="attachment-icon" />}
                      </div>
                    )}
                  </div>
                  <div className="message-time">
                    {msg.timestamp}
                    {msg.user === 'You' && <FaShieldAlt className="security" />}
                  </div>
                </div>
              ))
            )}
            <div ref={messageEndRef} />
          </div>

          {/* Members Panel */}
          {showMembers && (
            <div className="members-panel">
              <div className="panel-header">
                <h4>Members ({currentChat.members.length})</h4>
                <button onClick={() => setShowMembers(false)}>
                  <FaTimes />
                </button>
              </div>
              <div className="members-list">
                {currentChat.members.map((member, idx) => (
                  <div key={idx} className="member">
                    <div className="member-avatar">
                      {member.charAt(0)}
                    </div>
                    <span>{member} {member === 'You' && '(You)'}</span>
                    {member === 'AI Assistant' && <span className="ai-badge">AI</span>}
                  </div>
                ))}
              </div>
              <button className="invite-btn">
                <FaUserPlus /> Invite People
              </button>
            </div>
          )}

          {/* Input Area */}
          <form className="chat-input" onSubmit={sendMessage}>
            {/* Emoji Picker */}
            {showEmoji && (
              <div className="emoji-picker" ref={emojiRef}>
                <div className="picker-header">
                  <span>Emojis</span>
                  <button type="button" onClick={() => setShowEmoji(false)}>
                    <FaTimes />
                  </button>
                </div>
                <div className="emojis-grid">
                  {emojis.map((emoji, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="emoji-btn"
                      onClick={() => addEmoji(emoji)}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Attachment Menu */}
            {showAttach && (
              <div className="attach-menu" ref={attachRef}>
                <button type="button" onClick={() => handleAttachment('poll')}>
                  <FaPoll /> Create Poll
                </button>
                <button type="button" onClick={() => handleAttachment('camera')}>
                  <FaCamera /> Take Photo
                </button>
                <button type="button" onClick={() => handleAttachment('audio')}>
                  <FaMusic /> Record Audio
                </button>
                <button type="button" onClick={() => handleAttachment('video')}>
                  <FaVideo /> Record Video
                </button>
                <button type="button" onClick={() => handleAttachment('location')}>
                  <FaMapPin /> Share Location
                </button>
                <button type="button" onClick={() => handleAttachment('documents')}>
                  <FaFile /> Upload Document
                </button>
              </div>
            )}

            <div className="input-row">
              <button
                type="button"
                className={`input-icon ${showEmoji ? 'active' : ''}`}
                onClick={() => {
                  setShowEmoji(!showEmoji);
                  setShowAttach(false);
                }}
              >
                <FaSmile />
              </button>

              <button
                type="button"
                className={`input-icon ${showAttach ? 'active' : ''}`}
                onClick={() => {
                  setShowAttach(!showAttach);
                  setShowEmoji(false);
                }}
              >
                <FaPaperclip />
              </button>

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  currentChat.type === 'ai' 
                    ? "Ask AI Assistant anything..." 
                    : `Message ${currentChat.name}...`
                }
                className="message-input"
              />

              {message.trim() ? (
                <button type="submit" className="send-btn">
                  <FaPaperPlane />
                </button>
              ) : (
                <button 
                  type="button" 
                  className={`voice-btn ${isRecording ? 'recording' : ''}`}
                  onClick={toggleRecording}
                >
                  <FaMicrophone />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Community;