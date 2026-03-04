import type { IntegrationIconType } from "@/types/integration.types"

export default function IntegrationIcon({ num, content }: IntegrationIconType) {
  return (
    <div className={`sc-integrations__icon sc-integrations__icon--${num}`}>
      {content}
    </div>
  )
}