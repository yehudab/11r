// The posts whose `trailSongs` list the song with this key, on any day.
export default function (posts, key) {
  return posts.filter(post => [post.data.trailSongs ?? []].flat(2).includes(key));
};
