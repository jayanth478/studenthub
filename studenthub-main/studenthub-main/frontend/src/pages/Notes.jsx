import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Search, 
  Plus, 
  Pin, 
  Archive, 
  Trash2, 
  Edit3, 
  Check, 
  X,
  FileText,
  Tag
} from 'lucide-react';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('notes'); // 'notes', 'archive'
  const [selectedTagFilter, setSelectedTagFilter] = useState('All');

  // Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formTags, setFormTags] = useState('');

  // Fetch Notes
  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/notes');
      setNotes(res.data);
    } catch (err) {
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // CRUD Actions
  const handleSaveNote = async (e) => {
    e.preventDefault();
    if (!formTitle || !formContent) return;

    const tagsArray = formTags
      ? formTags.split(',').map(tag => tag.trim().toLowerCase()).filter(tag => tag !== '')
      : [];

    try {
      if (editingNoteId) {
        // Edit Mode
        const res = await axios.put(`/api/notes/${editingNoteId}`, {
          title: formTitle,
          content: formContent,
          tags: tagsArray
        });
        setNotes(notes.map(n => n._id === editingNoteId ? res.data : n));
      } else {
        // Create Mode
        const res = await axios.post('/api/notes', {
          title: formTitle,
          content: formContent,
          tags: tagsArray
        });
        setNotes([res.data, ...notes]);
      }
      closeForm();
    } catch (err) {
      console.error(err);
    }
  };

  const handleTogglePin = async (note) => {
    try {
      const res = await axios.put(`/api/notes/${note._id}`, { pinned: !note.pinned });
      setNotes(notes.map(n => n._id === note._id ? res.data : n));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleArchive = async (note) => {
    try {
      const res = await axios.put(`/api/notes/${note._id}`, { archived: !note.archived });
      setNotes(notes.map(n => n._id === note._id ? res.data : n));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteNote = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;
    try {
      await axios.delete(`/api/notes/${id}`);
      setNotes(notes.filter(n => n._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const openForm = (note = null) => {
    if (note) {
      setEditingNoteId(note._id);
      setFormTitle(note.title);
      setFormContent(note.content);
      setFormTags(note.tags.join(', '));
    } else {
      setEditingNoteId(null);
      setFormTitle('');
      setFormContent('');
      setFormTags('');
    }
    setIsModalOpen(true);
  };

  const closeForm = () => {
    setIsModalOpen(false);
    setFormTitle('');
    setFormContent('');
    setFormTags('');
    setEditingNoteId(null);
  };

  // Extract all unique tags
  const uniqueTags = ['All', ...new Set(notes.flatMap(n => n.tags))];

  // Filtering Notes logic
  const filteredNotes = notes.filter(note => {
    // Tab archive condition
    const isArchivedMatch = selectedTab === 'archive' ? note.archived : !note.archived;
    
    // Tag filter matching
    const isTagMatch = selectedTagFilter === 'All' || note.tags.includes(selectedTagFilter.toLowerCase());

    // Search query matching
    const isSearchMatch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          note.content.toLowerCase().includes(searchQuery.toLowerCase());

    return isArchivedMatch && isTagMatch && isSearchMatch;
  });

  const pinnedNotes = filteredNotes.filter(n => n.pinned);
  const regularNotes = filteredNotes.filter(n => !n.pinned);

  // Stats
  const statTotal = notes.filter(n => !n.archived).length;
  const statPinned = notes.filter(n => n.pinned && !n.archived).length;
  const statArchived = notes.filter(n => n.archived).length;
  const statTags = uniqueTags.length - 1; // subtract 'All'

  return (
    <div className="flex-1 p-8 overflow-y-auto max-w-7xl mx-auto space-y-8">
      {/* Top Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-semibold text-textMuted tracking-wider uppercase">← Back to Dashboard</span>
          <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Notes Hub 📓</h1>
          <p className="text-sm text-textMuted mt-0.5">Capture your thoughts, ideas, and lecture course notes.</p>
        </div>

        <button 
          onClick={() => openForm()}
          className="flex items-center space-x-2 px-4 py-2.5 bg-white hover:bg-zinc-200 text-black font-semibold rounded-xl text-sm transition shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>
      </header>

      {/* Stats Counter */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'TOTAL NOTES', value: statTotal },
          { label: 'PINNED', value: statPinned, color: 'text-accentOrange' },
          { label: 'ARCHIVED', value: statArchived, color: 'text-zinc-500' },
          { label: 'UNIQUE TAGS', value: statTags, color: 'text-accentBlue' }
        ].map((stat, idx) => (
          <div key={idx} className="p-4 bg-darkCard border border-darkBorder rounded-2xl flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-wider text-textMuted">{stat.label}</span>
            <span className={`text-xl font-bold ${stat.color || 'text-white'}`}>{stat.value}</span>
          </div>
        ))}
      </section>

      {/* Filters Bar */}
      <section className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between p-2 bg-darkCard/30 border border-darkBorder rounded-xl">
        <div className="flex items-center space-x-1.5 p-1 bg-zinc-950/60 rounded-lg">
          <button 
            onClick={() => { setSelectedTab('notes'); setSelectedTagFilter('All'); }}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold transition ${selectedTab === 'notes' ? 'bg-zinc-800 text-white shadow-sm' : 'text-textMuted hover:text-white'}`}
          >
            Notes
          </button>
          <button 
            onClick={() => { setSelectedTab('archive'); setSelectedTagFilter('All'); }}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold transition ${selectedTab === 'archive' ? 'bg-zinc-800 text-white shadow-sm' : 'text-textMuted hover:text-white'}`}
          >
            Archive
          </button>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950/80 border border-darkBorder focus:border-accentBlue rounded-xl pl-9 pr-4 py-2.5 text-xs text-white focus:outline-none placeholder-zinc-600 transition"
          />
        </div>
      </section>

      {/* Tag pills list */}
      <section className="flex flex-wrap gap-2">
        {uniqueTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTagFilter(tag)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
              selectedTagFilter === tag 
                ? 'bg-accentBlue/10 border-accentBlue text-white' 
                : 'bg-darkCard/50 border-darkBorder text-textMuted hover:text-white hover:border-zinc-700'
            }`}
          >
            {tag === 'All' ? 'All Notes' : `#${tag}`}
          </button>
        ))}
      </section>

      {/* Notes Area */}
      {loading ? (
        <div className="flex justify-center items-center py-24">
          <div className="w-10 h-10 border-4 border-accentBlue border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="text-center py-24 border border-dashed border-darkBorder rounded-2xl bg-darkCard/20">
          <FileText className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
          <h4 className="text-white font-medium">No notes match your filters</h4>
          <p className="text-xs text-textMuted mt-1">Try resetting search query, changing filters, or creating a new note.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Pinned Section */}
          {pinnedNotes.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-accentOrange tracking-widest uppercase flex items-center space-x-1.5">
                <Pin className="w-3.5 h-3.5 fill-accentOrange" />
                <span>Pinned</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {pinnedNotes.map((note) => (
                  <NoteCard 
                    key={note._id} 
                    note={note} 
                    onPin={handleTogglePin} 
                    onArchive={handleToggleArchive} 
                    onDelete={handleDeleteNote}
                    onEdit={openForm}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Regular Section */}
          {regularNotes.length > 0 && (
            <div className="space-y-4">
              {pinnedNotes.length > 0 && (
                <h3 className="text-xs font-bold text-textMuted tracking-widest uppercase">Others</h3>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {regularNotes.map((note) => (
                  <NoteCard 
                    key={note._id} 
                    note={note} 
                    onPin={handleTogglePin} 
                    onArchive={handleToggleArchive} 
                    onDelete={handleDeleteNote}
                    onEdit={openForm}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Editor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-darkCard border border-darkBorder rounded-2xl w-full max-w-xl p-6 shadow-2xl space-y-5 animate-scale-in">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">
                {editingNoteId ? 'Edit Note' : 'Create New Note'}
              </h3>
              <button onClick={closeForm} className="text-textMuted hover:text-white transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNote} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase mb-1.5">Title</label>
                <input
                  type="text"
                  required
                  placeholder="Note title"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full bg-zinc-950 border border-darkBorder focus:border-accentBlue rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none placeholder-zinc-700 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase mb-1.5">Tags (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. math, lecture1, exam-prep"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  className="w-full bg-zinc-950 border border-darkBorder focus:border-accentBlue rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none placeholder-zinc-700 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase mb-1.5">Content</label>
                <textarea
                  required
                  rows={6}
                  placeholder="Start writing..."
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  className="w-full bg-zinc-950 border border-darkBorder focus:border-accentBlue rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none placeholder-zinc-700 transition resize-none"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-zinc-900 border border-darkBorder hover:bg-zinc-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-black bg-white hover:bg-zinc-200 transition"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Sub-component: NoteCard
const NoteCard = ({ note, onPin, onArchive, onDelete, onEdit }) => {
  // Helper to extract first name initial
  const getAvatarInitials = () => {
    return 'BK';
  };

  return (
    <div className="group relative bg-darkCard/50 border border-darkBorder hover:border-zinc-800 rounded-2xl p-5 transition flex flex-col justify-between min-h-[160px] space-y-4 hover:shadow-lg">
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-accentPurple/10 border border-accentPurple/20 flex items-center justify-center font-bold text-xs text-accentPurple">
            {getAvatarInitials()}
          </div>
          <div>
            <h4 className="font-semibold text-sm text-white line-clamp-1 group-hover:text-accentBlue transition duration-200">{note.title}</h4>
            <span className="text-[10px] text-textMuted">{new Date(note.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Pin button */}
        <button 
          onClick={() => onPin(note)}
          className={`p-1.5 rounded-lg border transition ${
            note.pinned 
              ? 'bg-accentOrange/10 border-accentOrange/30 text-accentOrange' 
              : 'border-transparent text-zinc-600 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Pin className={`w-3.5 h-3.5 ${note.pinned ? 'fill-accentOrange' : ''}`} />
        </button>
      </div>

      <p className="text-xs text-textMuted leading-relaxed line-clamp-3 whitespace-pre-line">{note.content}</p>

      <div className="flex items-center justify-between pt-3 border-t border-darkBorder/40">
        <div className="flex flex-wrap gap-1 max-w-[150px]">
          {note.tags && note.tags.map((tag, idx) => (
            <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-950 text-textMuted flex items-center space-x-0.5">
              <Tag className="w-2.5 h-2.5 text-accentBlue" />
              <span>{tag}</span>
            </span>
          ))}
        </div>

        {/* Hover Controls */}
        <div className="flex items-center space-x-1.5">
          <button 
            onClick={() => onEdit(note)}
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition"
            title="Edit Note"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          
          <button 
            onClick={() => onArchive(note)}
            className={`p-1.5 rounded-lg transition ${
              note.archived 
                ? 'text-accentPurple hover:bg-zinc-900' 
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
            title={note.archived ? "Unarchive Note" : "Archive Note"}
          >
            <Archive className="w-3.5 h-3.5" />
          </button>

          <button 
            onClick={() => onDelete(note._id)}
            className="p-1.5 text-accentRed/70 hover:text-accentRed hover:bg-accentRed/10 rounded-lg transition"
            title="Delete Note"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notes;
