const topic = document.querySelector('#topic');
const messageLink = document.querySelector('#message-link');
const messageUrl = new URL(messageLink.href);
const introduction = messageUrl.searchParams.get('text');

function updateMessage() {
  const message = topic.value
    ? `${introduction} The topic I'd like to explore is ${topic.value.toLowerCase()}.`
    : introduction;

  messageUrl.searchParams.set('text', message);
  messageLink.href = messageUrl.href;
}

topic.addEventListener('change', updateMessage);

document.querySelectorAll('[data-topic]').forEach((card) => {
  card.addEventListener('click', () => {
    topic.value = card.dataset.topic;
    updateMessage();
  });
});

window.addEventListener('pageshow', updateMessage);
