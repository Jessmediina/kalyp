import { ref } from 'vue'

const subject = ref('')
const intentId = ref(0)

export function useContactIntent() {
  function requestSubject(value) {
    subject.value = value
    intentId.value += 1
  }

  return { subject, intentId, requestSubject }
}
