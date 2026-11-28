// The posts whose `trailSongs` list the song with this key, oldest first.
export default function (posts, key) {
  return posts.filter(post => (post.data.trailSongs || []).includes(key));
};
