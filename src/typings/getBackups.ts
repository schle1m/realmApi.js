export interface Backup {
  backupId: string;
  lastModifiedDate: number;
  size: number;
  metadata: {
    template_name: string;
    game_difficulty: "PEACEFUL" | "EASY" | "NORMAL" | "HARD";
    seed: string;
    name: string;
    game_server_version: string;
    enabled_packs: string;
    description: string;
    game_mode: "SURVIVAL" | "CREATIVE" | "ADVENTURE" | "SPECTATOR";
    world_type: "NORMAL" | "FLAT";
  };
}
export interface getBackupResponse {
    status: number;
    json: {backups: Backup[]} | {errorCode: number, errorMsg: string} 
}