<template>
    <div class="showcase">
        <div class="inner-section">
            <h1>Buttons</h1>
            <div class="flex items-center justify-center gap-10">
                <Button text="Primary Button" variant="primary" />
                <Button text="Secondary Button" variant="secondary" />
                <Button text="Success Button" variant="success" />
                <Button text="Danger Button" variant="danger" />
                <Button text="Warning Button" variant="warning" />
                <Button text="Default Button" />
            </div>
            <div class="flex items-center justify-center gap-10">
                <Button text="Primary Button" variant="primary" outlined/>
                <Button text="Secondary Button" variant="secondary" outlined/>
                <Button text="Success Button" variant="success" outlined/>
                <Button text="Danger Button" variant="danger" outlined/>
                <Button text="Warning Button" variant="warning" outlined/>
                <Button text="Default Button" outlined/>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts"></script>