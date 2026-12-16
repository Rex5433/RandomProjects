"""Launch Quest for the DragonText with Python 3."""
import json
import random
import tkinter as tk
from pathlib import Path

ROOT = Path(__file__).resolve().parent
STORY = json.loads((ROOT / "story/earth.json").read_text(encoding="utf-8"))
NIGHT, PANEL, GOLD, CREAM = "#141322", "#242037", "#ffcb77", "#fff1cf"


class Game:
    def __init__(self, window):
        self.window = window
        window.title("Quest for the DragonText")
        window.configure(bg=NIGHT)
        window.resizable(False, False)
        scale = 3 if window.winfo_screenwidth() >= 1024 and window.winfo_screenheight() >= 850 else 2
        self.width = 320 * scale
        self.art = {
            key: tk.PhotoImage(file=str(ROOT / "art" / (key + ".png"))).zoom(scale)
            for key in ("start", "dragon")
        }
        frame = tk.Frame(window, bg=PANEL, width=self.width)
        frame.pack(padx=12, pady=12)
        header = tk.Frame(frame, bg=NIGHT)
        header.pack(fill="x")
        tk.Label(header, text="Quest for the DragonText", font=("Georgia", 19, "bold"),
                 bg=NIGHT, fg=GOLD).pack(side="left", pady=(0, 10))
        self.pages = tk.Label(header, font=("Consolas", 13), bg=NIGHT, fg=GOLD)
        self.pages.pack(side="right")
        self.scene = tk.Label(frame, bd=0, highlightthickness=0)
        self.scene.pack()
        tk.Frame(frame, height=3, bg=GOLD).pack(fill="x")

        def label(font, color, top):
            widget = tk.Label(frame, bg=PANEL, fg=color, anchor="w", justify="left",
                              font=font, wraplength=self.width - 48)
            widget.pack(fill="x", padx=20, pady=(top, 0))
            return widget

        self.place = label(("Consolas", 12, "bold"), "#97dbbd", 14)
        self.title = label(("Georgia", 18), CREAM, 5)
        self.body = label(("Georgia", 13), "#ece4ef", 8)
        self.body.configure(height=5 if scale == 2 else 4)
        self.controls = tk.Frame(frame, bg=PANEL)
        self.controls.pack(fill="x", padx=20, pady=16)
        self.go("start")

    def show(self, place, title, body, actions):
        self.place.configure(text=place.upper())
        self.title.configure(text=title)
        self.body.configure(text=body)
        for child in self.controls.winfo_children():
            child.destroy()
        for i, (caption, target) in enumerate(actions.items()):
            button = tk.Button(self.controls, text=caption, font=("Consolas", 12, "bold"),
                               bg="#443955" if i else GOLD, fg=CREAM if i else NIGHT,
                               activebackground="#97dbbd", relief="flat", padx=10, pady=6,
                               command=lambda dest=target: self.go(dest))
            button.pack(side="left", padx=(0, 9))
            if not i:
                button.focus_set()

    def go(self, scene):
        cave = scene in {"dragon", "fight", "retry", "strike", "heal", "boost", "lost", "won"}
        self.scene.configure(image=self.art["dragon" if cave else "start"])
        self.pages.configure(text=f"Pages  {int(scene == 'won')} / 5")
        if scene == "start":
            self.hp = 100
            self.show("Chapter I  /  Earth", "The soldier’s wish",
                      "Five dragons guard the scattered pages of a book that grants one wish. "
                      "What name is stitched inside your cloak?", {"Begin quest": "dream"})
            self.name = tk.Entry(self.controls, font=("Consolas", 14), width=18,
                                 bg=NIGHT, fg=CREAM, insertbackground=GOLD)
            self.name.pack(side="left", before=self.controls.winfo_children()[0],
                           padx=(0, 12), ipady=5)
            self.name.bind("<Return>", lambda event: self.go("dream"))
            self.name.focus_set()
            return
        if scene == "dream":
            self.hero = self.name.get().strip()[:18] or "Soldier"
        if scene == "rush":
            self.hp -= 35
        if scene in {"fight", "retry"}:
            if scene == "fight":
                self.initial_hp = self.hp
            self.hp = self.initial_hp
            self.enemy, self.potions, self.booster = 20, 3, True
            return self.battle("The dragon braces against the stone. A potion restores up to 40 HP and uses a turn.")
        if scene in {"strike", "boost", "heal"}:
            return self.turn(scene)
        self.show(*STORY[scene])

    def turn(self, action):
        if action == "heal":
            self.potions -= 1
            gain = min(40, 100 - self.hp)
            self.hp += gain
            report = f"You recover {gain} HP."
        else:
            damage = random.randint(2, 6)
            if action == "boost":
                damage += 5
                self.booster = False
            self.enemy -= damage
            if self.enemy <= 0:
                return self.go("won")
            report = f"You deal {damage} damage."
        hit = random.randint(10, 30)
        self.hp -= hit
        if self.hp <= 0:
            return self.go("lost")
        self.battle(f"{report} The dragon hits back for {hit}.")

    def battle(self, report):
        actions = {"Strike": "strike"}
        if self.booster:
            actions["Boosted strike"] = "boost"
        if self.potions and self.hp < 100:
            actions[f"Potion × {self.potions}"] = "heal"
        self.show(f"Earth Dragon  ·  {self.enemy} / 20 HP",
                  f"{self.hero}  ·  {self.hp} / 100 HP", report, actions)


if __name__ == "__main__":
    root = tk.Tk()
    Game(root)
    root.mainloop()
